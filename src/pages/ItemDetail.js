/**
 * 상세 보기 페이지
 * 할 일 항목의 상세 정보를 보여주고 수정 및 삭제 기능을 제공합니다.
 *
 * 특이사항
 * - 이미지 업로드 시 파일 크기와 형식을 검증합니다.
 * - 최초 상태와 수정된 상태를 비교하여 수정 버튼의 활성화 여부를 결정합니다. (리렌더링 방지를 위해 ref 사용)
 */

import { ALLOWED_FILE_NAME_REGEX, MAX_FILE_SIZE } from "../constants/policy";
import { TENANT_ID } from "../constants/tenant_id";
import CheckListDetail from "../components/CheckListDetail";
import DeleteButton from "../components/DeleteButton";
import EditButton from "../components/EditButton";
import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import { ClipLoader } from "react-spinners";
import './ItemDetail.css';

export default function ItemDetail() {
  const { itemId } = useParams();
  const navigate = useNavigate();

  const [isLoading, setIsLoading] = useState(true);

  const [id, setId] = useState("");
  const [name, setName] = useState("");
  const [isCompleted, setIsCompleted] = useState(false);
  const [memo, setMemo] = useState("");
  const [imagePreview, setImagePreview] = useState("");
  const [file, setFile] = useState(null);

  const originalData = useRef({
    name: "",
    isCompleted: false,
    memo: "",
  });

  const isModified =
    originalData.current.name !== name ||
    originalData.current.isCompleted !== isCompleted ||
    originalData.current.memo !== memo ||
    file !== null;

  const fileInputRef = useRef(null);

  const handleClickEdit = async () => {
    const confirm = window.confirm("수정하시겠습니까?");
    let imageUrl = undefined;

    if (!confirm) {
      return;
    }

    if (file) {
      const formData = new FormData();
      formData.append("image", file);

      const res = await fetch(
        `${process.env.REACT_APP_API_URL}/${TENANT_ID}/images/upload`,
        {
          method: "POST",
          body: formData,
        }
      );

      const data = await res.json();
      imageUrl = data.url;
    }

    toast.promise(
      async () => {
        await fetch(
          `${process.env.REACT_APP_API_URL}/${TENANT_ID}/items/${id}`,
          {
            method: "PATCH",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              name,
              memo,
              imageUrl,
              isCompleted,
            }),
          }
        );
        navigate("/");
      },
      {
        loading: "수정 중...",
        success: "수정되었습니다.",
        error: "수정에 실패했습니다.",
      }
    );
  };

  const handleClickDelete = async () => {
    const confirm = window.confirm("삭제하시겠습니까?");

    if (!confirm) {
      return;
    }

    toast.promise(
      async () => {
        await fetch(
          `${process.env.REACT_APP_API_URL}/${TENANT_ID}/items/${id}`,
          {
            method: "DELETE",
          }
        );
        navigate("/");
      },
      {
        loading: "삭제 중...",
        success: "삭제되었습니다.",
        error: "삭제에 실패했습니다.",
      }
    );
  };

  const handleChangeFile = (e) => {
    const file = e.target.files?.[0];

    if (file) {
      if (file.size > MAX_FILE_SIZE) {
        alert("파일 크기는 5MB를 초과할 수 없습니다.");
        return;
      }

      if (!file.type.startsWith("image/")) {
        alert("이미지 파일만 업로드할 수 있습니다.");
        return;
      }

      if (!ALLOWED_FILE_NAME_REGEX.test(file.name)) {
        alert("파일 이름은 영어만 가능합니다.");
        return;
      }

      setFile(file);
    }
  };

  const fetchData = async () => {
    setIsLoading(true);
    const res = await fetch(
      `${process.env.REACT_APP_API_URL}/${TENANT_ID}/items/${itemId}`
    );

    const data = await res.json();

    setId(data.id);
    setName(data.name);
    setIsCompleted(data.isCompleted);
    setMemo(data.memo || "");
    setImagePreview(data.imageUrl);
    setIsLoading(false);

    originalData.current = {
      name: data.name,
      isCompleted: data.isCompleted,
      memo: data.memo || "",
    };
  };

  // 컴포넌트가 마운트될 때와 itemId가 변경될 때마다 데이터를 가져옵니다.
  useEffect(() => {
    fetchData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [itemId]);

  // file이 변경될 때마다 새로운 이미지 미리보기 생성하고, 컴포넌트 언마운트 시 정리합니다.
  useEffect(() => {
    const blobUrl = file ? URL.createObjectURL(file) : null;

    if (blobUrl) {
      setImagePreview(blobUrl);
    }

    return () => {
      if (blobUrl) {
        URL.revokeObjectURL(blobUrl);
      }
    };
  }, [file]);

  if (isLoading) {
    return (
      <div className="detail-loading">
        <ClipLoader />
      </div>
    );
  }

  return (
    <div className="detail-container">
      <CheckListDetail
        name={name}
        setName={setName}
        isCompleted={isCompleted}
        setIsCompleted={setIsCompleted}
      />

      <div className="detail-grid">
        <input
          ref={fileInputRef}
          accept="image/*"
          type="file"
          onChange={handleChangeFile}
          hidden
        />

        {imagePreview ? (
          <div className="image-preview">
            <img
              className="preview-img"
              src={imagePreview}
              alt="preview"
            />
            <button
              onClick={() => fileInputRef.current?.click()}
              className="edit-image-button"
            >
              <img
                className="edit-icon"
                src="/btn/edit.svg"
                alt="edit"
              />
            </button>
          </div>
        ) : (
          <div className="image-placeholder">
            <img
              className="placeholder-icon"
              src="/ic/img.svg"
              alt="placeholder"
            />
            <button
              onClick={() => fileInputRef.current?.click()}
              className="add-image-button"
            >
              <img
                className="add-icon"
                src="/btn/plus.svg"
                alt="plus"
              />
            </button>
          </div>
        )}

        <div className="memo-container" style={{ backgroundImage: 'url(/img/memo.svg)' }}>
          <div className="memo-title">Memo</div>
          <textarea
            className="memo-textarea"
            value={memo}
            onChange={(e) => setMemo(e.target.value)}
            placeholder="메모를 입력하세요"
          />
        </div>
      </div>

      <div className="button-group">
        <EditButton onClick={handleClickEdit} disabled={!isModified} />
        <DeleteButton onClick={handleClickDelete} />
      </div>
    </div>
  );
}

