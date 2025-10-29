/**
 * 메인 페이지
 * 할 일 목록을 보여주고 추가할 수 있는 페이지입니다.
 *
 * 특이사항
 * - 사용자 인터랙션을 위해 클라이언트 컴포넌트로 작성되었습니다.
 * - 각 API 호출의 상태에 따라 토스트 알림을 표시합니다.
 */

import { useEffect, useState } from "react";
import { TENANT_ID } from "../constants/tenant_id";
import Search from "../components/Search";
import AddButton from "../components/AddButton";
import CheckList from "../components/CheckList";
import toast from "react-hot-toast";
import { ClipLoader } from "react-spinners";
import './Home.css';

export default function Home() {
  const [items, setItems] = useState([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  const completedItems = items.filter(
    (item) => item.isCompleted === true
  );

  const uncompletedItems = items.filter(
    (item) => item.isCompleted === false
  );

  const fetchData = async () => {
    setIsLoading(true);

    const res = await fetch(
      `${process.env.REACT_APP_API_URL}/${TENANT_ID}/items`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
    const data = await res.json();

    if (!res.ok) {
      toast.error("할 일을 불러오는 데 실패했습니다.");
      setIsLoading(false);
      return;
    }

    setIsLoading(false);
    setItems(data);
  };

  const addTodo = async (e) => {
    e.preventDefault();

    if (input.length === 0) return;

    toast.promise(
      async () => {
        await fetch(`${process.env.REACT_APP_API_URL}/${TENANT_ID}/items`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name: input,
          }),
        });

        setInput("");
        fetchData();
      },
      {
        loading: "할 일 추가 중...",
        success: "할 일이 추가되었습니다.",
        error: "할 일을 추가하는 데 실패했습니다.",
      }
    );
  };

  const checkTodo = async (id, isCompleted) => {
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
              isCompleted: !isCompleted,
            }),
          }
        );

        fetchData();
      },
      {
        loading: "할 일 상태 변경 중...",
        success: "할 일 상태가 변경되었습니다.",
        error: "할 일 상태 변경에 실패했습니다.",
      }
    );
  };

  useEffect(() => {
    fetchData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="home-container">
      <form className="home-form" onSubmit={addTodo}>
        <Search value={input} onChange={(e) => setInput(e.target.value)} />
        <AddButton type="submit" disabled={input.length === 0} />
      </form>

      {isLoading ? (
        <div className="home-loading">
          <ClipLoader />
        </div>
      ) : (
        <div className="home-grid">
          <div className="home-section">
            <img src="/img/todo.svg" alt="todo" className="section-header" />
            <div className="section-content">
              {uncompletedItems.length > 0 ? (
                uncompletedItems.map((item) => (
                  <CheckList
                    key={item.id}
                    id={item.id}
                    name={item.name}
                    isCompleted={item.isCompleted}
                    checkTodo={checkTodo}
                  />
                ))
              ) : (
                <div className="empty-state">
                  <img
                    src="/img/empty-todo-fallback.svg"
                    alt="empty todo"
                    className="empty-image"
                  />
                  <div className="empty-text">
                    할 일이 없어요.
                    <br />
                    TODO를 새롭게 추가해주세요!
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="home-section">
            <img src="/img/done.svg" alt="todo" className="section-header" />
            <div className="section-content">
              {completedItems.length > 0 ? (
                completedItems.map((item) => (
                  <CheckList
                    key={item.id}
                    id={item.id}
                    name={item.name}
                    isCompleted={item.isCompleted}
                    checkTodo={checkTodo}
                  />
                ))
              ) : (
                <div className="empty-state">
                  <img
                    src="/img/empty-done-fallback.svg"
                    alt="empty todo"
                    className="empty-image"
                  />
                  <div className="empty-text">
                    아직 다 한 일이 없어요.
                    <br />
                    해야 할 일을 체크해보세요!
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

