package com.transportpro.transportpro.repository;

import com.transportpro.transportpro.entity.Expense;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ExpenseRepository extends JpaRepository<Expense, Long> {
}